# Licensed to the Apache Software Foundation (ASF) under one
# or more contributor license agreements.  See the NOTICE file
# distributed with this work for additional information
# regarding copyright ownership.  The ASF licenses this file
# to you under the Apache License, Version 2.0 (the
# "License"); you may not use this file except in compliance
# with the License.  You may obtain a copy of the License at
#
#   http://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing,
# software distributed under the License is distributed on an
# "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
# KIND, either express or implied.  See the License for the
# specific language governing permissions and limitations
# under the License.

from pathlib import Path
import sys

import pytest

from .conftest import run_command


pytestmark = pytest.mark.unit


def test_subprocess_helper_captures_output_and_nonzero_status(tmp_path: Path):
    result = run_command([sys.executable, "-c", "print('stdout'); raise SystemExit(7)"], cwd=tmp_path, check=False)
    assert result.returncode == 7
    assert result.stdout.strip() == "stdout"


def test_subprocess_helper_enforces_timeout():
    with pytest.raises(pytest.fail.Exception, match="timed out"):
        run_command([sys.executable, "-c", "import time; time.sleep(2)"], timeout=0.01)
